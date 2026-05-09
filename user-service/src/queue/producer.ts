import { getChannel, assertQueue } from "../config/rabbitmq.js";

export const publishToQueue = async (
  queue: string,
  message: object
) => {
  const channel = getChannel();

  await assertQueue(queue);

  channel.sendToQueue(
    queue,
    Buffer.from(JSON.stringify(message)),
    {
      persistent: true,
    }
  );
};