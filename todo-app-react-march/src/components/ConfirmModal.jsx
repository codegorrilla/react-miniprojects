import { forwardRef, useImperativeHandle, useRef } from "react";
import { createPortal } from "react-dom";

const ConfirmModal = forwardRef(function Modal({ title, actions }, ref) {
	const dialog = useRef();

	useImperativeHandle(ref, () => {
		return {
			open: () => {
				dialog.current.showModal();
			},

			close: () => {
				dialog.current.close();
			},
		};
	});

	return createPortal(
		<dialog
			ref={dialog}
			className='fixed inset-0 rounded-lg shadow-xl p-0 border-0 border-stone-950 backdrop:bg-black/50 m-auto max-w-sm  overflow-hidden'>
			<div className='w-[400px] h-[200px] p-6 bg-stone-950 text-white rounded-lg flex flex-col justify-between'>
				<h2 className='text-xl font-bold text-gray-900 mb-4 text-left text-white'>
					{title}
				</h2>
				<form
					method='dialog'
					id='modal-actions'
					className='flex gap-3 justify-end'>
					{actions}
				</form>
			</div>
		</dialog>,
		document.body,
	);
});

export default ConfirmModal;
