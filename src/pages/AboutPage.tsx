const AboutPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-200 via-teal-100 to-blue-200">
      <div className="backdrop-blur-md bg-white/30 border border-white/40 rounded-xl shadow-lg p-8 max-w-md w-full text-center">
        <h1 className="text-3xl font-bold mb-2 text-gray-800">Bem-vindo à About Page!</h1>
        <p className="text-gray-700 text-lg">
          <em className="py-2 block">Aproveite a harmonia das cores!</em>
          A cor verde representa equilíbrio e esperança. <br /> Essa cor transmite sensação de frescor e bem-estar, tornando o ambiente mais acolhedor.
        </p>
      </div>
    </div>
  );
}

export default AboutPage;