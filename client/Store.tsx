import { create } from "zustand";

type OpenSideBar = {
    isOpen: boolean,
    setIsOpen: () => void
}

export const useOpenSideBar = create<OpenSideBar>((set) => ({
    isOpen: false,
    setIsOpen: () => set((state) => ({
        isOpen: !state.isOpen
    }))
}))