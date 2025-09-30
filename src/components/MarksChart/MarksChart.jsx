import React, { use } from "react";
import { Bar, BarChart, XAxis, YAxis } from "recharts";

const MarksChart = ({ marksPromise }) => {
	const marksDataRes = use(marksPromise);
	const marksData = marksDataRes.data;
	// console.log(marksData);

	const studentsMarks = marksData.map((studentData) => {
		const student = {
			id: studentData.id,
			name: studentData.name,
			physics: studentData.marks.physics,
			chemistry: studentData.marks.chemistry,
			math: studentData.marks.math,
		};
		const average =
			(student.chemistry + student.physics + student.math) / 3;

		student.average = average;

		return student;
	});
	// console.log(studentsMarks);

	return (
		<div>
			<BarChart width={600} height={400} data={studentsMarks}>
				<XAxis dataKey={"name"}></XAxis>
				<YAxis></YAxis>

				<Bar dataKey={"average"} fill="green"></Bar>
				<Bar dataKey={"chemistry"} fill="pink"></Bar>
			</BarChart>
		</div>
	);
};

export default MarksChart;
