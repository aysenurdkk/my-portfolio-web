import { useToast } from "../../hooks/use-toast"

export function Toaster() {
    const { toasts } = useToast()

    return (
        <div className="fixed top-4 right-4 z-50 space-y-2">
            {toasts.map(function ({ id, title, description, action, ...props }) {
                return (
                    <div
                        key={id}
                        className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg p-4 max-w-sm"
                    >
                        <div className="flex items-start">
                            <div className="flex-1">
                                {title && (
                                    <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                                        {title}
                                    </h4>
                                )}
                                {description && (
                                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                                        {description}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}