
'use client';

import Head from 'next/head';

export default function TestPage() {
  return (
    <>
      <Head>
        <title>Página de Teste - ScriptLead</title>
        <script src="https://leadplug.app/FORM-ID.js" data-mode="floating" defer></script>
      </Head>
      <div className="font-sans text-gray-800 bg-gray-50 min-h-screen">
        <header className="bg-white shadow-md">
          <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
            <div className="text-2xl font-bold text-gray-900">Meu Site de Teste</div>
            <div>
              <a href="#" className="text-gray-600 hover:text-gray-900 px-3 py-2">Home</a>
              <a href="#" className="text-gray-600 hover:text-gray-900 px-3 py-2">Sobre</a>
              <a href="#" className="text-gray-600 hover:text-gray-900 px-3 py-2">Contato</a>
            </div>
          </nav>
        </header>

        <main className="container mx-auto px-6 py-12">
          <article className="prose lg:prose-xl max-w-4xl mx-auto">
            <h1>O Guia Definitivo para Testar Formulários</h1>
            <p className="lead">
              Neste artigo, vamos explorar a importância de testar formulários e como o ScriptLead facilita esse processo.
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
            
            <div id="form-container" className="my-12 p-8 border-2 border-dashed border-gray-300 rounded-lg text-center bg-gray-100">
                <h2 className="text-xl font-semibold text-gray-600">Área do Formulário Incorporado</h2>
                <p className="text-gray-500 mt-2">Se você escolheu o modo "Incorporado", seu formulário aparecerá aqui.</p>
            </div>

            <p>
              Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Cras mattis consectetur purus sit amet fermentum. Donec id elit non mi porta gravida at eget metus. Nullam id dolor id nibh ultricies vehicula ut id elit.
            </p>
            <blockquote>
              "Testar é a alma do negócio. Com o ScriptLead, o teste se torna uma parte integrada e sem atritos do seu fluxo de trabalho de desenvolvimento."
            </blockquote>
            <p>
              Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Maecenas sed diam eget risus varius blandit sit amet non magna. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.
            </p>
          </article>
        </main>

        <footer className="bg-gray-800 text-white mt-12">
          <div className="container mx-auto px-6 py-4 text-center">
            <p>&copy; 2025 Meu Site de Teste. Todos os direitos reservados.</p>
          </div>
        </footer>
      </div>
    </>
  );
}
