const AdminHead = ({ title, hint, children }) => (
  <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
    <div>
      <h2 className="title text-4xl">{title}</h2>
      <p className="mt-2 max-w-prose text-mute">{hint}</p>
    </div>
    {children}
  </div>
);

export default AdminHead;
