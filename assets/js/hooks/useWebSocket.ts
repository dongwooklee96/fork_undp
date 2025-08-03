import { useState, useEffect } from "react";
import { Socket } from "phoenix";

export const useWebSocket = () => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [activeChannels, setActiveChannels] = useState<{[taskId: string]: any}>({});

  useEffect(() => {
    const newSocket = new Socket("/socket", {});
    newSocket.connect();
    setSocket(newSocket);
    
    return () => {
      Object.values(activeChannels).forEach((channel: any) => {
        channel.leave();
      });
      newSocket.disconnect();
    };
  }, []);

  const subscribeToTask = (taskId: string, onProgressUpdate: (payload: any) => void, onTrainingCompleted: (payload: any) => void, onTrainingError: (payload: any) => void) => {
    if (!socket) {
      console.warn(`⚠️ Socket not ready for task ${taskId}`);
      return;
    }
    
    if (activeChannels[taskId]) {
      console.log(`📡 Task ${taskId} already subscribed`);
      return;
    }

    console.log(`🔗 Subscribing to task ${taskId}`);
    const channel = socket.channel(`ml_training:${taskId}`, {});
    
    setActiveChannels(prev => ({...prev, [taskId]: channel}));
    
    channel.join()
      .receive("ok", (resp) => {
        console.log(`📡 Task ${taskId} 채널 조인 성공:`, resp);
      })
      .receive("error", (resp) => {
        console.error(`❌ Task ${taskId} 채널 조인 실패:`, resp);
        setActiveChannels(prev => {
          const updated = {...prev};
          delete updated[taskId];
          return updated;
        });
      });

    channel.on("progress_update", onProgressUpdate);
    channel.on("training_completed", onTrainingCompleted);
    channel.on("training_error", onTrainingError);
  };

  const unsubscribeFromTask = (taskId: string) => {
    const channel = activeChannels[taskId];
    if (channel) {
      channel.leave();
      setActiveChannels(prev => {
        const updated = {...prev};
        delete updated[taskId];
        return updated;
      });
    }
  };

  return { socket, activeChannels, subscribeToTask, unsubscribeFromTask };
};