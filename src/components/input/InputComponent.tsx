import './InputComponent.css'

type InputComponentProps = {
    value: string;
    onChange: (value: string) => void;
    onSubmit?: () => void;
}

export function InputComponent({ value, onChange, onSubmit }: InputComponentProps) {

    return (
        <div
            className="input-container"
        >
            <input
                type="text"
                placeholder="buscar personagem..."
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' && onSubmit) {
                        onSubmit();
                    }
                }}
            />
            <button onClick={onSubmit} disabled={!onSubmit}>
                BUSCA
            </button>
        </div>
    )
}