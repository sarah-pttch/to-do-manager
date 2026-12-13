import { Alert, Snackbar } from '@mui/material'
import type { SnackbarState } from '../typings'

interface GlobalSnackBarProps {
    snackbar: SnackbarState
    onClose: () => void
}

export default function GlobalSnackbar({ snackbar, onClose }: GlobalSnackBarProps) {
    return (
        <Snackbar
            open={snackbar.open}
            autoHideDuration={4000}
            onClose={onClose}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
            <Alert
                onClose={onClose}
                severity={snackbar.severity}
                variant="filled"
            >
                {snackbar.message}
            </Alert>
        </Snackbar>
    )
}