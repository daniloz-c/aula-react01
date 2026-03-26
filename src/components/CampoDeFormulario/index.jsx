import './style.css'
export default function CampoDeFormulario({children, ...props}){
    return(
        <fieldset>
            {children}
            <input {...props} />
        </fieldset>
    )
}