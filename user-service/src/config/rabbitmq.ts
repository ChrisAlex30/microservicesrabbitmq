import amqp from "amqplib";

let channel: amqp.Channel;

export const connectRabbitMQ = async () => {
  const connection = await amqp.connect(
    process.env.RABBITMQ_URL!
  );

  channel = await connection.createChannel();

  console.log("RabbitMQ connected");
};

export const getChannel = () => {
  if (!channel) {
    throw new Error("RabbitMQ channel not initialized");
  }

  return channel;
};

export const assertQueue = async (queueName: string) => {
  const channel = getChannel();

  await channel.assertQueue(queueName, {
    durable: true,
  });
};