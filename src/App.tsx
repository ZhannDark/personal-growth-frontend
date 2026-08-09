import keycloak from './auth/keycloak';

function App() {
  const isAuth = keycloak.authenticated;
  const username = keycloak.tokenParsed?.preferred_username;

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-950">
      <div className="w-full max-w-md bg-slate-900/90 border border-slate-800 rounded-2xl p-8 shadow-2xl backdrop-blur-xl text-center">
        {/* Иконка / Иллюстрация */}
        <div className="w-16 h-16 bg-indigo-600/20 text-indigo-400 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-indigo-500/30">
          <span className="text-3xl">🚀</span>
        </div>

        <h1 className="text-2xl font-bold text-white mb-2">
          Personal Growth OS
        </h1>
        <p className="text-slate-400 text-sm mb-8">
          Платформа развития & Авторизация через Keycloak
        </p>

        {isAuth ? (
          <div className="space-y-6">
            <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700/50 text-left">
              <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1">
                Текущая сессия
              </div>
              <div className="flex items-center gap-2 text-emerald-400 font-medium text-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Авторизован:{' '}
                <span className="text-white font-bold">{username}</span>
              </div>
            </div>

            <button
              onClick={() => keycloak.logout()}
              className="w-full py-3 px-4 bg-rose-600/10 hover:bg-rose-600/20 text-rose-400 font-medium rounded-xl border border-rose-500/20 transition-all duration-200 cursor-pointer"
            >
              Выйти из системы
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700/50 text-left">
              <p className="text-xs text-slate-400 leading-relaxed">
                Доступ ограничен. Нажмите кнопку ниже для безопасного входа
                через провайдер Keycloak.
              </p>
            </div>

            <button
              onClick={() => keycloak.login()}
              className="w-full py-3.5 px-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl shadow-lg shadow-indigo-600/25 transition-all duration-200 cursor-pointer"
            >
              Войти через Keycloak
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
