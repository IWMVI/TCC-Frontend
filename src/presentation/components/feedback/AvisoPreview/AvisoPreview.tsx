import {Construction} from 'lucide-react';
import styles from '@/presentation/components/feedback/AvisoPreview/AvisoPreview.module.css';

interface AvisoPreviewProps {
    mensagem: string;
}

export function AvisoPreview({mensagem}: Readonly<AvisoPreviewProps>) {
    return (
        <div className={styles.aviso}>
            <Construction size={18} strokeWidth={1.5} aria-hidden="true"/>
            <p>{mensagem}</p>
        </div>
    );
}
