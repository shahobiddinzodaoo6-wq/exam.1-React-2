import React, { useState } from 'react'
import { useParams } from 'react-router'
import { useTodo } from '../store/Todo'
import { Input, Modal } from 'antd'
import edit from '../assets/edit.svg'
import { useFormik } from 'formik'

interface IData {
    id: number,
    name: string,
    status: boolean,
    avatar: string
}

const Info = () => {
    let { id } = useParams()
    let { data, editUser } = useTodo()

    let info = data.find((user) => user.id == id)

    const { setFieldValue, handleChange, handleSubmit, values, resetForm } = useFormik(
        {
            initialValues: {
                name: "",
                age: 0,
                avatar: ""
            },
            onSubmit: (value) => {
                editUser({
                    id: id,
                    ...value
                })
                handleCancel()
            }
        }
    )

    let [editModal, setEditModal] = useState(false)


    const showModal = () => {
        setEditModal(true);
    };


    const handleCancel = () => {
        setEditModal(false);
    };

    function handleEdit(user) {
        setFieldValue("name", user.name)
        setFieldValue("age", user.age)
        setFieldValue("avatar", user.avatar)
    }



    return (
        <div>
            <img src={info.avatar} className='w-[150px] h-[150px] rounded-[50%] m-[50px]' alt="" />
            <h1 className='text-[20px]'>{info.name}</h1>
            <div className=' flex gap-[50px]'>
                <h1>{info.age}</h1>
                <img src={edit} onClick={() => {
                    showModal()
                    handleEdit(info)
                }} alt="" />
            </div>
            {info.status && (
                <p className='text-[green] mt-[10px]'>Active</p>
            )
            }
            {!info.status && (
                <p className='text-[red] mt-[10px]'>Inactive</p>
            )
            }




            <Modal
                title="Basic Modal"
                closable={{ 'aria-label': 'Custom Close Button' }}
                open={editModal}
                onCancel={handleCancel}
                footer={null}
            >
                <form onSubmit={handleSubmit} >
                    <Input type="text" name='name' value={values.name} onChange={handleChange} />
                    <Input type="text" name='age' value={values.age} onChange={handleChange} />
                    <Input type="text" name='avatar' value={values.avatar} onChange={handleChange} />
                    <button type='submit'>Save</button>
                </form>
            </Modal>
        </div>
    )
}

export default Info