interface PageHeaderProps {
  title: string;
  subtitle: string;
  icon: {
    type: 'svg' | 'text';
    content: string;
  };
  gradient: string;
}

export default function PageHeader({ title, subtitle, icon, gradient }: PageHeaderProps) {
  return (
    <div className="page-header">
      <div className="tool-icon" style={{ background: gradient }}>
        {icon.type === 'svg' ? (
          <div dangerouslySetInnerHTML={{ __html: icon.content }} />
        ) : (
          <span style={{ fontSize: '4rem', fontWeight: 'bold', color: icon.content === 'Ai' ? '#FF9A00' : '#31a8ff' }}>
            {icon.content}
          </span>
        )}
      </div>
      <div className="page-title">
        <h1>{title}</h1>
        <h2>{subtitle}</h2>
      </div>
    </div>
  );
}
