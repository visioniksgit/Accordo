import { Col, Row } from 'reactstrap';
import { useTranslation } from '@/utils/translations';
import {
  RiBuildingLine,
  RiMailLine,
  RiPhoneLine,
  RiSmartphoneLine,
} from 'react-icons/ri';

const ContactLeftSideBox = () => {
  const { t } = useTranslation('common');
  return (
    <Col lg={12}>
      <div className="left-sidebar-box">
        <Row>
          <Col xl={12}>
            <div className="contact-title">
              <h3>{t('GetInTouch')}</h3>
            </div>

            <div className="contact-detail mb-4">
              <Row className="g-4">
                <h3>Registered office :</h3>
                <Col xxl={4} lg={4} sm={6}>
                  <a href='tel:9898989898' className="contact-detail-box h-100">
                    <div className="contact-icon">
                      <RiPhoneLine />
                    </div>
                    <div className="contact-detail-title">
                      <h4>Phone</h4>
                    </div>

                    <div className="contact-detail-contain">
                      <p>+91-9898989898</p>
                    </div>
                  </a>
                </Col>

                <Col xxl={4} lg={4} sm={6}>
                  <a href='mailto:test@gmail.com' className="contact-detail-box h-100">
                    <div className="contact-icon">
                      <RiMailLine />
                    </div>
                    <div className="contact-detail-title">
                      <h4>Email</h4>
                    </div>

                    <div className="contact-detail-contain">
                      <p>test@gmail.com</p>
                    </div>
                  </a>
                </Col>

                <Col xxl={4} lg={4} sm={6}>
                  <div className="contact-detail-box h-100">
                    <div className="contact-icon">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
                        <circle cx="12" cy="10" r="2.3" />
                      </svg>
                    </div>
                    <div className="contact-detail-title">
                      <h4>Address</h4>
                    </div>

                    <div className="contact-detail-contain">
                      <p>2439+Q56, D Mart Rd, Sector 5, New Panvel East, Panvel, Maharashtra 410206
                      </p>
                    </div>
                  </div>
                </Col>

                {/* <Col xxl={6} lg={12} sm={6}>
                  <div className="contact-detail-box h-100">
                    <div className="contact-icon">
                      <RiBuildingLine />
                    </div>
                    <div className="contact-detail-title">
                      <h4>{themeOption?.contact_us?.detail_4?.label}</h4>
                    </div>

                    <div className="contact-detail-contain">
                      <p>{themeOption?.contact_us?.detail_4?.text}</p>
                    </div>
                  </div>
                </Col> */}
              </Row>
            </div>
            {/* <div className="contact-detail">
              <Row className="g-4">
                <h3>Administrative office :</h3>
                <Col xxl={4} lg={4} sm={6}>
                  <a href='tel:9898989898' className="contact-detail-box h-100">
                    <div className="contact-icon">
                      <RiPhoneLine />
                    </div>
                    <div className="contact-detail-title">
                      <h4>Phone</h4>
                    </div>

                    <div className="contact-detail-contain">
                      <p>+91-9898989898</p>
                    </div>
                  </a>
                </Col>

                <Col xxl={4} lg={4} sm={6}>
                  <a href='mailto:test@gmail.com' className="contact-detail-box h-100">
                    <div className="contact-icon">
                      <RiMailLine />
                    </div>
                    <div className="contact-detail-title">
                      <h4>Email</h4>
                    </div>

                    <div className="contact-detail-contain">
                      <p>test@gmail.com</p>
                    </div>
                  </a>
                </Col>

                <Col xxl={4} lg={4} sm={6}>
                  <div className="contact-detail-box h-100">
                    <div className="contact-icon">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
                        <circle cx="12" cy="10" r="2.3" />
                      </svg>
                    </div>
                    <div className="contact-detail-title">
                      <h4>Address</h4>
                    </div>

                    <div className="contact-detail-contain">
                      <p>2439+Q56, D Mart Rd, Sector 5, New Panvel East, Panvel, Maharashtra 410206
                      </p>
                    </div>
                  </div>
                </Col>

                
              </Row>
            </div> */}
          </Col>
        </Row>
      </div>
    </Col>
  );
};

export default ContactLeftSideBox;
