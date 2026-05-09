import amqp from "amqplib";
import dotenv from "dotenv";

dotenv.config();

const start = async () => {
  try {
    const connection = await amqp.connect(
      process.env.RABBITMQ_URL!
    );

    const channel = await connection.createChannel();

    await channel.assertQueue("email_queue", {
      durable: true,
    });

    console.log("Task service waiting for messages...");

    channel.consume("email_queue", async (msg) => {
      if (!msg) return;

      const data = JSON.parse(
        msg.content.toString()
      );

      console.log("Processing task:", data);

      // simulate email send
      await new Promise((resolve) =>
        setTimeout(resolve, 1000)
      );

      console.log("Email sent!");

      channel.ack(msg);
    });

  } catch (error) {
    console.error(
      "RabbitMQ connection failed. Retrying..."
    );

    setTimeout(start, 5000);
  }
};

start();