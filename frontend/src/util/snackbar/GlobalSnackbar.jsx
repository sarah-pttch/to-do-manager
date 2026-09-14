import { Alert, Snackbar } from '@mui/material'

export default function GlobalSnackbar({ snackbar, onClose }) {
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