type ProgressBarProps = {
  current: number;
  total: number;
};

export default function ProgressBar({ current, total }: ProgressBarProps) {
  const progressPct = total > 0 ? Math.round((current / total) * 100) : 0;

  return (
    <div className="sidebar-card">
      <div className="sidebar-label">Progress</div>
      <div className="sidebar-progress-n">
        Question <b>{current}</b> of {total}
      </div>
      <div className="bar sidebar-bar">
        <i style={{ width: `${progressPct}%` }} />
      </div>
    </div>
  );
}
