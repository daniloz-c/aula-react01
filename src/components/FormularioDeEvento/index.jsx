import TituloFormulario from "../TituloFormulario"
import Label from "../Label"
import CampoDeFormulario from "../CampoDeFormulario"

export default function FormularioDeEvento(props) {
    return (
        <form className="form-evento">
            <TituloFormulario>cadastrar formulário</TituloFormulario>
            <TituloFormulario>cadastrar clientes</TituloFormulario>
            <TituloFormulario>cadastrar Evento</TituloFormulario>
            <CampoDeFormulario
                type="text"
                id="nome"
                placeholder="Digite o nome do evento"
            >Campos de Formulario</CampoDeFormulario>

            <h2>Preencha para criar um evento</h2>

            <fieldset>
                <Label>Qual é o nome do evento?</Label>
                <input type="text" id="nome" />
            </fieldset>
        </form>
    )
}