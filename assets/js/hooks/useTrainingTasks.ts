import { useState } from "react";

interface TrainingTask {
  taskId: string;
  name: string;
  model: string;
  targetColumn: string;
  selectedColumns: string[];
  trainingConfig: any;
  status: string;
  progress: number;
  currentEpoch: number;
  totalEpochs: number;
  currentMetrics: {
    accuracy: number;
    loss: number;
    val_accuracy: number;
    val_loss: number;
  };
  elapsedTime: number;
  estimatedTimeRemaining: number;
  logs: string[];
  startTime?: Date;
  endTime?: Date;
  createdAt: Date;
  lastUpdate?: Date;
}

export const useTrainingTasks = (initialRunningTasks: any[] = [], initialCompletedTasks: any[] = []) => {
  const [runningTasks, setRunningTasks] = useState<TrainingTask[]>(initialRunningTasks);
  const [completedTasks, setCompletedTasks] = useState<TrainingTask[]>(initialCompletedTasks);
  const [currentTask, setCurrentTask] = useState<TrainingTask | null>(null);

  const createTask = (taskId: string, model: string, targetColumn: string, selectedColumns: string[], trainingConfig: any, mlModels: any[]) => {
    const newTask: TrainingTask = {
      taskId,
      name: `${mlModels.find((m) => m.id === model)?.name} 학습`,
      model,
      targetColumn,
      selectedColumns: [...selectedColumns],
      trainingConfig: { ...trainingConfig },
      status: "running",
      progress: 0,
      currentEpoch: 0,
      totalEpochs: 50,
      currentMetrics: {
        accuracy: 0,
        loss: 0,
        val_accuracy: 0,
        val_loss: 0,
      },
      elapsedTime: 0,
      estimatedTimeRemaining: 0,
      logs: [`[${new Date().toLocaleTimeString()}] 학습 요청을 전송 중...`],
      startTime: new Date(),
      createdAt: new Date(),
    };

    setRunningTasks(prev => [...prev, newTask]);
    setCurrentTask(newTask);
    return newTask;
  };

  const updateTask = (taskId: string, updates: Partial<TrainingTask>) => {
    setRunningTasks(prev => 
      prev.map(task => 
        task.taskId === taskId ? { ...task, ...updates } : task
      )
    );

    if (currentTask?.taskId === taskId) {
      setCurrentTask(prev => prev ? { ...prev, ...updates } : prev);
    }
  };

  const completeTask = (taskId: string, finalData: any) => {
    const task = runningTasks.find(t => t.taskId === taskId);
    if (!task) return;

    const completedTask = {
      ...task,
      status: "completed",
      progress: 100,
      currentEpoch: finalData.total_epochs,
      totalEpochs: finalData.total_epochs,
      currentMetrics: finalData.final_metrics,
      elapsedTime: finalData.total_elapsed_time,
      estimatedTimeRemaining: 0,
      logs: [...(task.logs || []), `[${new Date().toLocaleTimeString()}] ${finalData.message}`],
      endTime: new Date()
    };

    setRunningTasks(prev => prev.filter(t => t.taskId !== taskId));
    setCompletedTasks(prev => [completedTask, ...prev]);
    
    if (currentTask?.taskId === taskId) {
      setCurrentTask(null);
    }
  };

  const failTask = (taskId: string, errorMessage: string) => {
    updateTask(taskId, {
      status: "failed",
      logs: [...(runningTasks.find(t => t.taskId === taskId)?.logs || []), 
             `[${new Date().toLocaleTimeString()}] ❌ 오류: ${errorMessage}`],
      endTime: new Date()
    });
  };

  const cancelTask = (taskId: string) => {
    updateTask(taskId, {
      status: "cancelled",
      endTime: new Date(),
      logs: [...(runningTasks.find(t => t.taskId === taskId)?.logs || []),
             `[${new Date().toLocaleTimeString()}] 학습이 사용자에 의해 중단되었습니다.`]
    });

    if (currentTask?.taskId === taskId) {
      setCurrentTask(prev => prev ? {
        ...prev,
        status: "cancelled",
        endTime: new Date(),
        logs: [...prev.logs, `[${new Date().toLocaleTimeString()}] 학습이 사용자에 의해 중단되었습니다.`]
      } : prev);
    }
  };

  return {
    runningTasks,
    completedTasks,
    currentTask,
    setCurrentTask,
    createTask,
    updateTask,
    completeTask,
    failTask,
    cancelTask
  };
};