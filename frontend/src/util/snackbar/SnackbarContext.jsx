import React, { createContext, useCallback, useContext, useState } from 'react'
import GlobalSnackbar from './GlobalSnackbar'

const SnackbarContext = createContext({})

export function SnackbarProvider({ children }) {
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "info",
    })

    const showSnackbar = useCallback((message, severity = "info") => {
        setSnackbar({
            open: true,
            message,
            severity,
        })
    }, [])

    const closeSnackbar = () => {
        setSnackbar((prev) => ({
            ...prev,
            open: false,
        }))
    }

    return (
        <SnackbarContext.Provider
            value={{
                showSnackbar,
                showSuccess: (msg) => showSnackbar(msg, "success"),
                showError: (msg) => showSnackbar(msg, "error"),
            }}
        >
            {children}
            <GlobalSnackbar
                snackbar={snackbar}
                onClose={closeSnackbar}
            />
        </SnackbarContext.Provider>
    )
}

export function useSnackbar() {
    return useContext(SnackbarContext)
}
