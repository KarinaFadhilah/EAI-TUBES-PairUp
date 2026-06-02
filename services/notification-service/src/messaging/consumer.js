import amqp from 'amqplib';
import { sendEmail } from '../services/emailService.js';

const RABBITMQ_URL = process.env.RABBITMQ_URL || 'amqp://localhost';

export const startConsumer = async () => {
  try {
    const connection = await amqp.connect(RABBITMQ_URL);
    const channel = await connection.createChannel();
    const exchange = 'pairup_events';

    await channel.assertExchange(exchange, 'topic', { durable: true });
    
    // Create an exclusive queue for notifications
    const q = await channel.assertQueue('notification_queue', { durable: true });
    
    // Bind queue to the topics we care about (EAI Routing Patterns)
    await channel.bindQueue(q.queue, exchange, 'team.#');
    await channel.bindQueue(q.queue, exchange, 'project.#');

    console.log('[RabbitMQ] Notification consumer listening to events on "notification_queue"...');

    channel.consume(q.queue, async (msg) => {
      if (msg !== null) {
        const routingKey = msg.fields.routingKey;
        const payload = JSON.parse(msg.content.toString());
        console.log(`[RabbitMQ] Received event '${routingKey}' with payload:`, payload);

        try {
          if (routingKey === 'team.invited') {
            await sendEmail(
              `user-invitee-${payload.inviteeId}@university.edu`,
              `PairUp: Undangan Kolaborasi Tim ${payload.teamName}!`,
              `<p>Halo,</p><p>Anda baru saja diundang untuk bergabung dalam tim kolaborasi <strong>${payload.teamName}</strong>.</p><p>Buka platform PairUp untuk menerima atau menolak undangan.</p>`
            );
          } else if (routingKey === 'team.created') {
            await sendEmail(
              `user-leader-${payload.leaderId}@university.edu`,
              `PairUp: Tim ${payload.teamName} Berhasil Dibuat!`,
              `<p>Halo Ketua Tim,</p><p>Selamat! Tim kolaborasi baru Anda yang bernama <strong>${payload.teamName}</strong> telah berhasil didaftarkan.</p>`
            );
          }
          
          channel.ack(msg);
        } catch (err) {
          console.error('[RabbitMQ] Error processing event:', err.message);
          channel.nack(msg);
        }
      }
    });

  } catch (error) {
    console.log('[RabbitMQ] Consumer failed to connect (RabbitMQ broker might still be starting up). Retrying in 5 seconds...');
    setTimeout(startConsumer, 5000);
  }
};
