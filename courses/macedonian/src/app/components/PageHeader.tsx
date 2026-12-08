import { Link } from "react-router-dom";
import { IconChevronLeft } from "./Icons";

export function PageHeader({ title }: { title: string }) {
  return (
    <div className="page-header">
      <Link to="/" className="page-back" aria-label="Back to home">
        <IconChevronLeft size={20} />
      </Link>
      <h1>{title}</h1>
    </div>
  );
}
