export default function ProjectsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <p className="project-heading">My Project Collection</p>
      {children}
    </>
  );
}
