import React from "react";

const Link = ({ route }) => {
	return (
		<li className="lg:mr-10 hover:bg-amber-400 px-4">
			<a href={route.path}>{route.name}</a>
		</li>
	);
};

export default Link;
