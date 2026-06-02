import amqp from 'amqplib';

const RABBITMQ_URL = process.env.RABBITMQ_URL || 'amqp://localhost';

export const publishEvent = async (routingKey, payload) => {
  try {
    const connection = await amqp.connect(RABBITMQ_URL);
    const channel = await connection.createChannel();
    const exchange = 'pairup_events';

    await channel.assertExchange(exchange, 'topic', { durable: true });
    channel.publish(exchange, routingKey, Buffer.from(JSON.stringify(payload)), {
      persistent: true,
    });

    console.log(`[RabbitMQ] Published event '${routingKey}' with payload:`, payload);

    await channel.close();
    await connection.close();
  } catch (error) {
    console.log('[RabbitMQ] Failed to publish event (RabbitMQ might be offline or starting):', error.message);
  }
};
