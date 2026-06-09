import { startConsumer } from './messaging/consumer.js';

console.log('Notification Service (Passive Event Consumer) is starting...');

// Start the RabbitMQ event listener
startConsumer();
