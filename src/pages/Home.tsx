import React, { useState } from 'react'
import { useTodo } from '../store/Todo'
import info from '../assets/info.svg'
import delet from '../assets/delete.svg'
import edit from '../assets/edit.svg'
import { Link } from 'react-router'
import { useFormik } from 'formik'
import { Button, Input, Modal } from 'antd'



interface IData {
    id: number,
    name: string,
    status: boolean,
    avatar: string
}



const Home = () => {




    const { data, deleteUser, addUser, editUser } = useTodo()

    let [idx, setIdx] = useState(null)

    const { setFieldValue, handleChange, handleSubmit, values, resetForm } = useFormik(
        {
            initialValues: {
                name: "",
                age: 0,
                avatar: ""
            },
            onSubmit: (value) => {
                addUser({
                    id: Date.now(),
                    name: value.name,
                    age: value.age,
                    avatar: value.avatar,
                    status: false
                })
                handleCancel()
                resetForm()
            }
        }
    )

    let [addModal, setAddmodal] = useState(false)

    let [search, setSearch] = useState("")
    let [select, setSelect] = useState("")





    const showModal = () => {
        setAddmodal(true);
    };


    const handleCancel = () => {
        setAddmodal(false);
    };

    return (
        <div className='mt-[100px]'>
            <div className='flex justify-around mb-[30px] '>
                <Button type="primary" onClick={showModal}>
                    Open Modal
                </Button>
                <div className='flex gap-[20px]'>
                    <Input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder='Search...' />
                    <select value={select} onChange={(e) => setSelect(e.target.value)} >
                        <option value="">All</option>
                        <option value="true">Active</option>
                        <option value="false">Inactive</option>
                    </select>
                </div>
            </div>
            <table className='w-[80%] m-auto border-collapse text-left'>
                <thead>
                    <tr className='border-[1px] border-solid border-[#c5c5c5]'>
                        <th className='p-[20px]'>#</th>
                        <th className='p-[20px]'>Name</th>
                        <th className='p-[20px]'>Age</th>
                        <th className='p-[20px]'>Status</th>
                        <th className='p-[20px]'>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        data.filter((user:IData) => user.name.toLowerCase().includes(search.toLowerCase())).filter((e:IData) => e.status.toString().includes(select)).map((user:IData) => {
                            return <tr className='border-[1px] border-solid border-[#c5c5c5]'>
                                <td className='p-[20px]'>{user.id}</td>
                                <td className='p-[20px]'>
                                    <div className='flex gap-[10px]'>
                                        <img src={user.avatar} className='w-[55px] h-[55px] rounded-[50%] ' alt="" />
                                        <h1 className='text-[20px]'>{user.name}</h1>
                                    </div>
                                </td>
                                <td className='p-[20px]'>{user.age}</td>
                                <td className='p-[20px]'>
                                    {user.status && (
                                        <p className='text-[green]'>Active</p>
                                    )}
                                    {!user.status && (
                                        <p className='text-[red]'>Inactive</p>
                                    )}
                                </td>
                                <td className='p-[20px]'>
                                    <div className='flex gap-[10px]'>
                                        <Link to={`/info/${user.id}`}>
                                            <img src={info} className='w-[23px] h-[23px] ' alt="" />
                                        </Link>
                                        <img src={edit} className='w-[23px] h-[23px] ' alt="" />
                                        <img src={delet} onClick={() => deleteUser(user.id)} className='w-[23px] h-[23px] ' alt="" />
                                        <input checked={user.status} onClick={() => editUser({ ...user, status: !user.status })} type="checkbox" className='w-[23px] h-[23px]' />
                                    </div>
                                </td>
                            </tr>
                        })
                    }
                </tbody>
            </table>






            <Modal
                title="Basic Modal"
                closable={{ 'aria-label': 'Custom Close Button' }}
                open={addModal}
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

export default Home