import { useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import BarcelonaCardContent from './BarcelonaCardContent';

const BarcelonaModal = ({ attraction, onClose }) => {
    const dialog = useRef(null);
    const { t } = useTranslation();

    useLayoutEffect(() => {
        const element = dialog.current;
        element.showModal();
        return () => element.close();
    }, []);

    return createPortal(
        <dialog ref={dialog} className='attractionModal' aria-label={attraction.name}
            onCancel={onClose} onClick={event => {
                if (event.target === event.currentTarget) onClose();
            }}>
            <div className='barcelonaCard'>
                <button type='button' className='modalClose' aria-label={t('close attraction')}
                    onClick={onClose}>×</button>
                <BarcelonaCardContent attraction={attraction} />
            </div>
        </dialog>,
        document.body
    );
};

export default BarcelonaModal;
