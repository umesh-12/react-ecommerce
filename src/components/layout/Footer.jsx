import { APP_NAME } from "@/utils/constants";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>© {new Date().getFullYear()} {APP_NAME}. Built with React + Context API.</p>
      </div>
    </footer>
  );
}