const amqp = require('amqplib');

const receiveFromQueue = async() => {
    const queueName = 'task_queue';
    const connection = await amqp.connect('amqp://localhost');
    const channel = await connection.createChannel(connection);
    await channel.assertQueue(queueName, {durable: true});
    channel.consume(queueName, (message) => {
        console.log(message.content.toString());
        channel.ack(message);
    })
}

receiveFromQueue();