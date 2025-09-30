import React from "react";
import { Line, LineChart, XAxis, YAxis } from "recharts";

const resultData = [
	{
		id: 1,
		name: "Alice",
		physics: 85,
		chemistry: 78,
		math: 92,
	},
	{
		id: 2,
		name: "Bob",
		physics: 74,
		chemistry: 81,
		math: 69,
	},
	{
		id: 3,
		name: "Charlie",
		physics: 91,
		chemistry: 88,
		math: 95,
	},
	{
		id: 4,
		name: "Diana",
		physics: 67,
		chemistry: 72,
		math: 70,
	},
	{
		id: 5,
		name: "Ethan",
		physics: 80,
		chemistry: 85,
		math: 77,
	},
	{
		id: 6,
		name: "Fiona",
		physics: 92,
		chemistry: 90,
		math: 96,
	},
	{
		id: 7,
		name: "George",
		physics: 76,
		chemistry: 68,
		math: 72,
	},
	{
		id: 8,
		name: "Hannah",
		physics: 88,
		chemistry: 91,
		math: 84,
	},
	{
		id: 9,
		name: "Ian",
		physics: 70,
		chemistry: 65,
		math: 73,
	},
	{
		id: 10,
		name: "Julia",
		physics: 95,
		chemistry: 93,
		math: 98,
	},
];

const ResultChart = () => {
	return (
		<div>
			<LineChart width={600} height={400} data={resultData}>
				<XAxis dataKey={"name"}></XAxis>
				<YAxis></YAxis>

				<Line dataKey={"physics"}></Line>
				<Line dataKey="math" stroke="red"></Line>
			</LineChart>
		</div>
	);
};

export default ResultChart;
