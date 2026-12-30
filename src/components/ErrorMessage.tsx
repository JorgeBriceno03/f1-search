import { CircleAlert } from "lucide-react";


interface ErrorMessageProps {

    message: string;

}


export default function ErrorMessage({
    message
}: ErrorMessageProps) {

    return (

        <div className="flex flex-col items-center justify-center gap-4 py-16">

            <CircleAlert
                size={40}
                className="text-f1-red"
            />

            <p className="text-gray-400">
                {message}
            </p>

        </div>

    );

}