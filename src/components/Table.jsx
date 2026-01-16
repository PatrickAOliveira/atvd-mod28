import styles from "./Table.module.css";

const Table = () => {
	const tbImc = [
		{
			id: 1,
			imc: "Abaixo de 18.5",
			classf: "Abaixo do peso",
		},
		{
			id: 2,
			imc: "Entre 18.5 e 24.9",
			classf: "Peso ideal (Normal)",
		},
		{
			id: 3,
			imc: "Entre 25,0 e 29,9",
			classf: "Acima do peso (Sobrepeso)",
		},
		{
			id: 4,
			imc: "Entre 30,0 e 34,9",
			classf: "Obesidade Grau I",
		},
		{
			id: 5,
			imc: "Entre 35,0 e 39,9",
			classf: "Obesidade Grau II",
		},
		{
			id: 6,
			imc: "Acima de 40,0",
			classf: "Obesidade Grau III (Mórbida)",
		},
	];

	return (
		<div className={styles.tbContainer}>
			<h2>Classificação do IMC para Adultos (OMS)</h2>
			<table>
				<thead>
					<tr>
						<th>IMC (kg/m²)</th>
						<th className={styles.expand}>Classificação</th>
					</tr>
				</thead>
				<tbody>
					{tbImc.map(({ id, imc, classf }) => (
						<tr key={id}>
							<td>{imc}</td>
							<td>{classf}</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
};

export default Table;
