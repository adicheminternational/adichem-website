import "./AnnouncementBar.css";

type AnnouncementBarProps = {
  message: string;
};

export function AnnouncementBar({ message }: AnnouncementBarProps) {
  return (
    <div className="announcement-bar">
      <p>{message}</p>
    </div>
  );
}
