const amqp = require('amqplib');

const sendToQueue = async () => {
    const queueName = 'task_queue';
    const message = "Hello! from rabbit";

    const connection = await amqp.connect('amqp://localhost');
    const channel = await connection.createChannel(connection);

    await channel.assertQueue(queueName, {durable: true});
    channel.sendToQueue(queueName, Buffer.from(message), { persistent: true });
    console.log('[x] Sent:', message);

    setTimeout(() => connection.close(), 500);
}

sendToQueue();