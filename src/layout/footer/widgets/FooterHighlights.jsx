import React, { useMemo, useContext } from 'react';
import {
  FiHeadphones,
  FiPhoneCall,
  FiMail,
} from 'react-icons/fi';
import ThemeOptionContext from '@/helper/themeOptionsContext';

const FooterHighlights = () => {
  const { themeOption } = useContext(ThemeOptionContext);

  const highlights = useMemo(
    () => [
      {
        id: 1,
        label: 'Toll Free Number',
        // value:themeOption?.footer?.support_number ||
        // themeOption?.header?.support_number || '',
        value: '+91-9898989898',
        icon: <FiHeadphones />,
      },
      {
        id: 2,
        label: 'Alternative Helpline',
        value: '+91-9898989898',
        icon: <FiPhoneCall />,
      },
      {
        id: 3,
        label: 'Email',
        // value: themeOption?.footer?.support_email || '',
        value: 'test@gmail.com',
        icon: <FiMail />,
      },
      {
        id: 4,
        label: 'Address',
        // value: themeOption?.footer?.about_address || '',
        value: `2439+Q56, D Mart Rd, Sector 5, New Panvel East, Panvel, Maharashtra 410206
`,
        icon: (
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
        ),
      },
    ],
    [
      themeOption?.footer?.about_address,
      themeOption?.footer?.support_email,
      themeOption?.footer?.support_number,
      themeOption?.header?.support_number,
    ]
  );

  return (
    <div className="footer-highlights">
      {highlights.map((item) => (
        <div
          className={`highlight-item${item.label === 'Address' ? ' highlight-item--address' : ''}`}
          key={item.id}
        >
          <div className='highlight-icon-wrapper'>
            <span className="highlight-icon">{item.icon}</span>
          </div>
          {/* <div className="highlight-content">
            <h5 className="highlight-title">{item.label}</h5>
            {item.value ? (
              <p className="highlight-subtitle">{item.value}</p>
            ) : null}
          </div> */}
          <div className="highlight-content">
            <div className="highlight-title">{item.label}</div>

            {item.label === "Email" ? (
              <a href={`mailto:${item.value}`} className="highlight-subtitle">
                {item.value}
              </a>
            ) : item.label === "Support" || item.label === "Sales" ? (
              <a
                href={`tel:${item.value.replace(/-/g, "")}`}
                className="highlight-subtitle"
              >
                {item.value}
              </a>
            ) : (
              <p className="highlight-subtitle">{item.value}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default FooterHighlights;

