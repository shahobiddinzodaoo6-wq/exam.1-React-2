
import { create } from "zustand";


interface IData {
    id: number,
    name: string,
    status: boolean,
    avatar: string
}


export const useTodo = create((set) => (
    {
        data: [
            {
                id: 1,
                name: "Firuz",
                age: 19,
                status: false,
                avatar: "https://randomuser.me/api/portraits/men/1.jpg"
            },
            {
                id: 2,
                name: "Ahmad",
                age: 21,
                status: false,
                avatar: "https://randomuser.me/api/portraits/men/2.jpg"
            },
            {
                id: 3,
                name: "Ismoil",
                age: 18,
                status: false,
                avatar: "https://randomuser.me/api/portraits/men/3.jpg"
            }
        ],
        deleteUser: (id: number) =>
            set((state: any) => ({
                data: state.data.filter((user: IData) => user.id !== id)
            })),
        addUser: (user: IData) =>
            set((state: any) => ({
                data: [...state.data, user]
            })),
        editUser: (obj:IData) =>
            set((state: any) => ({
                data: state.data.map((user:IData) => obj.id == user.id ? obj : user)
            })),


    }
))