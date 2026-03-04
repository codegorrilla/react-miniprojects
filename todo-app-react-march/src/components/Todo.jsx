import React, { useState, useRef, useEffect } from "react";
import todo_icon from "../assets/todo_icon.png";
import TodoItems from "./TodoItems";
import InputTask from "./InputTask";

const Todo = () => {
	const [todoList, setTodoList] = useState(
		localStorage.getItem("todos") ?
			JSON.parse(localStorage.getItem("todos"))
		:	[],
	);

	const inputRef = useRef();

	const add = () => {
		const inputText = inputRef.current.value.trim();
		//console.log(inputText);

		if (inputText === "") {
			return null;
		}

		const newTodo = {
			id: Date.now(),
			text: inputText,
			isComplete: false,
		};

		setTodoList((prev) => [...prev, newTodo]);

		inputRef.current.value = "";

		//console.log(todoList);
	};

	const deleteTodo = (id) => {
		setTodoList((prev) => {
			return prev.filter((todo) => todo.id !== id);
		});
	};

	const toggleTasks = (id) => {
		setTodoList((prev) => {
			return prev.map((todo) => {
				if (todo.id === id) {
					return {
						...todo,
						isComplete: !todo.isComplete,
					};
				}

				return todo;
			});
		});
	};

	useEffect(() => {
		localStorage.setItem("todos", JSON.stringify(todoList));
	}, [todoList]);

	return (
		<div className='bg-white place-self-center w-11/12 max-w-md flex flex-col p-7 min-h-[550px] rounded-xl'>
			{/* ---- title ---- */}
			<div className='flex items-center mt-7 gap-2'>
				<img
					src={todo_icon}
					alt=''
					className='w-8'
				/>
				<h1 className='text-3xl font-semibold'>To-Do List</h1>
			</div>
			{/* ---- input box ---- */}
			<InputTask
				ref={inputRef}
				addTask={add}
			/>

			{/* ---- todo list ---- */}
			<div>
				{todoList.map((item, index) => {
					return (
						<TodoItems
							key={index}
							text={item.text}
							id={item.id}
							isComplete={item.isComplete}
							deleteTodo={deleteTodo}
							toggleTasks={toggleTasks}
						/>
					);
				})}
			</div>
		</div>
	);
};

export default Todo;
