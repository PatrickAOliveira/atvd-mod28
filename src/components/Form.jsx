import { useState } from "react";
import styles from "./Form.module.css";

const Form = () => {
	const [altura, setAltura] = useState();
	const [peso, setPeso] = useState();
	const [status, setStatus] = useState("");
	const [imc, setImc] = useState();

	const calcIMC = (e) => {
		e.preventDefault();

		setStatus("Calculando");
		setTimeout(() => {
			const imc = peso / (altura * altura);
			setImc(imc);
			setStatus("Sucesso");
		}, 2000);
	};

	return (
		<div className={styles.formContainer}>
			<form onSubmit={calcIMC}>
				<h2>Calcular IMC</h2>
				<div className={styles.inputBox}>
					<label htmlFor="altura">Altura (m)</label>
					<input
						type="text"
						id="altura"
						className={styles.field}
						placeholder="exemplo 1.70 m"
						onChange={({ target }) =>
							setAltura(parseFloat(target.value))
						}
						required
					/>
				</div>
				<div className={styles.inputBox}>
					<label htmlFor="peso">Peso (kg)</label>
					<input
						type="text"
						id="peso"
						className={styles.field}
						placeholder="exemplo 45 kg"
						onChange={({ target }) =>
							setPeso(parseFloat(target.value))
						}
						required
					/>
				</div>
				<div className={styles.inputBox}>
					{status === "" && <h3>--</h3>}
					{status === "Calculando" && <h3>Calculando...</h3>}
					{status === "Sucesso" && (
						<h3>{`Seu IMC é: ${imc.toFixed(2)}`}</h3>
					)}
				</div>
				<button type="submit">Confirmar</button>
			</form>
		</div>
	);
};

export default Form;
