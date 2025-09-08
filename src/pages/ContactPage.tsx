const ContactPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-200 via-blue-200 to-gray-200">
      <div className="backdrop-blur-md bg-white/30 border border-white/40 rounded-xl shadow-lg p-8 max-w-md w-full text-center">
        <h1 className="text-3xl font-bold mb-2 text-gray-800">Bem-vindo à Contact Page!</h1>
        <p className="text-gray-700 text-lg">
          <em className="py-2 block">Aproveite a harmonia das cores!</em>
          Você sabia que o azul é considerado a cor da calma e da tranquilidade?
        </p>
      </div>
    </div>
  );
}

export default ContactPage;