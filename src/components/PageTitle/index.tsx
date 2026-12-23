import './index.css'

type PageTitleProps = {
  children: string
}

function PageTitle({ children }: PageTitleProps) {
  return <h1 className="page-title">{children}</h1>
}

export default PageTitle
