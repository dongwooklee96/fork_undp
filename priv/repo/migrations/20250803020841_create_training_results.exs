defmodule UndpApp.Repo.Migrations.CreateProjectTrainingResults do
  use Ecto.Migration

  def change do
    create table(:project_training_results) do
      add :task_id, :string, null: false, comment: "고유한 학습 태스크 ID"
      add :project_id, :integer, null: false, comment: "프로젝트 ID"
      add :model_name, :string, null: false, comment: "사용된 ML 모델명"
      add :target_column, :string, null: false, comment: "예측 타겟 컬럼"
      add :selected_columns, {:array, :string}, default: [], comment: "학습에 사용된 특성 컬럼들"
      add :training_config, :map, default: %{}, comment: "학습 설정 (하이퍼파라미터 등)"
      add :final_accuracy, :float, comment: "최종 학습 정확도"
      add :final_loss, :float, comment: "최종 학습 손실"
      add :val_accuracy, :float, comment: "최종 검증 정확도"
      add :val_loss, :float, comment: "최종 검증 손실"
      add :training_duration, :integer, comment: "학습 소요 시간 (밀리초)"
      add :total_epochs, :integer, comment: "총 학습 에포크 수"

      add :status, :string,
        null: false,
        default: "running",
        comment: "학습 상태 (running, completed, failed, cancelled)"

      add :started_at, :utc_datetime, comment: "학습 시작 시간"
      add :completed_at, :utc_datetime, comment: "학습 완료 시간"
      add :model_path, :string, comment: "학습된 모델 파일 경로"
      add :notes, :text, comment: "추가 메모나 에러 메시지"

      timestamps(type: :utc_datetime)
    end

    create unique_index(:project_training_results, [:task_id])
    create index(:project_training_results, [:project_id])
    create index(:project_training_results, [:status])
    create index(:project_training_results, [:completed_at])
    create index(:project_training_results, [:model_name])
  end
end
