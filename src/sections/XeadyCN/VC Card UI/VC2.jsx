import React, { useState, useEffect } from 'react';

const IPage2 = () => {
  const [htmlContent, setHtmlContent] = useState('');

  useEffect(() => {
    fetch('/VC2.html')
      .then(response => response.text())
      .then(data => {
        setHtmlContent(data);
      })
      .catch(error => {
        console.error('Error fetching HTML file:', error);
      });
  }, []);

  return (
    <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
  );
};

export default IPage2;
