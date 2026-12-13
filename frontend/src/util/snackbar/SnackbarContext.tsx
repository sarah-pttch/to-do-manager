import {createContext, type ReactNode, useCallback, useContext, useMemo, useState} from 'react'
import GlobalSnackbar from './GlobalSnackbar'
import type { Severity, SnackbarState } from '../typings'

interface SnackbarContextValue {
    showSnackbar: (message: string, severity?: Severity) => void
    showSuccess: (message: string) => void
    showError: (message: string) => void
}

const SnackbarContext = createContext<SnackbarContextValue | null>(null)

export function SnackbarProvider({ children }: { children: ReactNode }) {
    const [snackbar, setSnackbar] = useState<SnackbarState>({
        open: false,
        message: '',
        severity: 'info',
    })

    const showSnackbar = useCallback((message: string, severity: Severity = 'info') => {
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

    const value = useMemo(() => ({
        showSnackbar,
        showSuccess: (msg: string) => showSnackbar(msg, 'success'),
        showError: (msg: string) => showSnackbar(msg, 'error'),
    }), [showSnackbar])

    return (
        <SnackbarContext.Provider value={value}>
            {children}
            <GlobalSnackbar
                snackbar={snackbar}
                onClose={closeSnackbar}
            />
        </SnackbarContext.Provider>
    )
}

export function useSnackbar() {
    const context = useContext(SnackbarContext)
    if (!context) {
        throw new Error('useSnackbar must be used within a SnackbarProvider')
    }
    return context
}
