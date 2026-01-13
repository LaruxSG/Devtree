type ErrorMessageProps = {
  children: React.ReactNode;
}
export default function ErrorMessage({ children } : ErrorMessageProps) {
  return (
    <p className=" bg-red-50 text-red-600 p-3 text-sm uppercase text-bold text-center">{children}</p>
  )
}
