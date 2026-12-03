import dynamic from 'next/dynamic';
import { useTranslation } from '@/utils/translations';
import Btn from '@/elements/buttons/Btn';
import CustomModal from './CustomModal';
import accordoSuccessCheck from '../../../public/assets/images/accordo-motion/accordo-success-check.json';

const Lottie = dynamic(
  () =>
    import('lottie-react').then(
      (mod) => mod.Lottie || mod.default?.Lottie || mod.default
    ),
  {
    ssr: false,
    loading: () => <div style={{ width: 76, height: 76, margin: '0 auto 8px' }} />,
  }
);

const SuccessModal = ({ modal, setModal, title, message, onClose }) => {
  const { t } = useTranslation('common');

  const handleClose = () => {
    if (onClose) {
      onClose();
    }
    setModal(false);
  };

  return (
    <CustomModal
      modal={modal}
      setModal={setModal}
      classes={{
        modalClass: 'theme-modal success-modal',
        modalHeaderClass: 'p-0',
      }}
    >
      {modal && (
        <div
          className="d-flex align-items-center justify-content-center mx-auto mb-2"
          style={{ width: 76, height: 76 }}
        >
          <Lottie
            src={accordoSuccessCheck}
            animationdata={accordoSuccessCheck}
            loop={false}
            autoplay={true}
            style={{ width: 76, height: 76 }}
          />
        </div>
      )}
      {title && <h5 className="modal-title">{title}</h5>}
      <p>{message || t('Action completed successfully')}</p>
      <div className="button-box">
        <Btn
          title="Awesome"
          className="btn btn-md theme-bg-color fw-bold text-light"
          onClick={handleClose}
        />
      </div>
    </CustomModal>
  );
};

export default SuccessModal;

