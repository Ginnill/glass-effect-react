const HomePage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 via-purple-200 to-pink-200">
      <div className="backdrop-blur-md bg-white/30 border border-white/40 rounded-xl shadow-lg p-8 max-w-md w-full text-center">
        <h1 className="text-3xl font-bold mb-2 text-gray-800">Bem-vindo à Homepage!</h1>
        <p className="text-gray-700 text-lg">
          <em className="py-2 block">Aproveite a harmonia das cores!</em>
          O rosa representa delicadeza e aconchego. <br />
          Essa cor transmite sensação de leveza e acolhimento, tornando o ambiente mais agradável e inspirador.
        </p>
      </div>
    </div>
  );
};

export default HomePage;