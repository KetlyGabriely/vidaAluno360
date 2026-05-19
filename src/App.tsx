import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom'

import Login from './pages/Login'
import Cadastro from './pages/Cadastro'
import Logado from './pages/Logado'

import CadastroAluno from './pages/CadastroAlunos'
import ConsultaAlunos from './pages/ConsultaAlunos'
import CadastroConquista from './pages/CadastroConquista'
import ConsultaConquistas from './pages/ConsultaConquistas'
import CadastroCurso from './pages/CadastroCurso'
import ConsultaCursos from './pages/ConsultaCursos'
import CadastroEventos from './pages/CadastroEventos'
import ConsultaEventos from './pages/ConsultaEventos'
import CadastroHobbies from './pages/CadastroHobbies'
import ConsultaHobbies from './pages/ConsultaHobbies'
import CadastroMeta from './pages/CadastroMeta'
import ConsultaMetas from './pages/ConsultaMetas'
import CadastroTarefas from './pages/CadastroTarefas'
import ConsultaTarefas from './pages/ConsultaTarefas'

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/cadastro"
          element={<Cadastro />}
        />

        <Route
          path="/logado"
          element={<Logado />}
        />

        <Route
          path="/alunos/cadastro"
          element={<CadastroAluno />}
        />

        <Route
          path="/alunos/consulta"
          element={<ConsultaAlunos />}
        />

        <Route
          path="/alunos/editar/:id"
          element={<CadastroAluno />}
        />

        <Route
          path="/conquistas/cadastro"
          element={<CadastroConquista />}
        />

        <Route
          path="/conquistas"
          element={<ConsultaConquistas />}
        />

        <Route
          path="/conquistas/editar/:id"
          element={<CadastroConquista />}
        />

        <Route
          path="/cursos/cadastro"
          element={<CadastroCurso />}
        />

        <Route
          path="/cursos"
          element={<ConsultaCursos />}
        />

        <Route
          path="/cursos/editar/:id"
          element={<CadastroCurso />}
        />

        <Route
          path="/eventos/cadastro"
          element={<CadastroEventos />}
        />

        <Route
          path="/eventos"
          element={<ConsultaEventos />}
        />

        <Route
          path="/eventos/editar/:id"
          element={<CadastroEventos />}
        />

        <Route
          path="/hobbies/cadastro"
          element={<CadastroHobbies />}
        />

        <Route
          path="/hobbies"
          element={<ConsultaHobbies />}
        />

        <Route
          path="/hobbies/editar/:id"
          element={<CadastroHobbies />}
        />

        <Route
          path="/metas/cadastro"
          element={<CadastroMeta />}
        />

        <Route
          path="/metas"
          element={<ConsultaMetas />}
        />

        <Route
          path="/metas/editar/:id"
          element={<CadastroMeta />}
        />

        <Route
          path="/tarefas/cadastro"
          element={<CadastroTarefas />}
        />

        <Route
          path="/tarefas"
          element={<ConsultaTarefas />}
        />

        <Route
          path="/tarefas/editar/:id"
          element={<CadastroTarefas />}
        />

      </Routes>

    </BrowserRouter>
  )
}

export default App