const Button = ({ children, className }) => {
  return (
    <button className={`${className} text-xl rounded-2xl px-5 py-2 text-white`}>
      {children}
    </button>
  )
}

export default Button