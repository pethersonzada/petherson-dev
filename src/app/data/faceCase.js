export const faceCase={
  "slug": "face-capture",
  "name": "Face Capture",
  "stack": [
    "Python",
    "OpenCV",
    "MediaPipe",
    "face_recognition",
    "NumPy",
    "LBPH"
  ],
  "images": [],
  "repository": "https://github.com/pethersonzada/face-capture",
  "languages": [
    "Python"
  ],
  "type": "Projeto de visão computacional",
  "summary": "Reconhecimento facial local por webcam, com duas abordagens: embeddings e LBPH.",
  "sections": [
    [
      "O problema real",
      "O projeto surgiu da ideia de estudar alternativas à chamada manual em escolas. O objetivo técnico foi experimentar detecção e reconhecimento facial por webcam."
    ],
    [
      "O que eu construí",
      "Implementei dois scripts Python: um usa face_recognition e OpenCV para comparar embeddings; o outro combina MediaPipe e LBPH para capturar exemplos, treinar um modelo local e reconhecer rostos. O cadastro usa imagens locais."
    ],
    [
      "Evidências e limites",
      "Os dois scripts estão disponíveis no GitHub. O código inclui tratamento de falhas de captura e imagens inválidas. Não há suíte automatizada, avaliação de precisão, validação em escola ou implantação comprovada. O portfólio não coleta imagens biométricas."
    ],
    [
      "Decisão técnica: duas abordagens",
      "Comparei uma abordagem de embeddings com um classificador de textura LBPH. O segundo exige treinamento local; não há benchmark que permita afirmar superioridade medida."
    ],
    [
      "Decisão técnica: processamento local",
      "O processamento ocorre no computador, sem serviço externo. Antes de qualquer aplicação real, seriam necessários consentimento, proteção de dados biométricos, avaliação de erros e mecanismos de segurança."
    ]
  ],
  "links": [
    [
      "Código e documentação",
      "https://github.com/pethersonzada/face-capture"
    ],
    [
      "Script de embeddings",
      "https://github.com/pethersonzada/face-capture/blob/be91f37c83faddc6264919fd034184eb6a9b1108/codigo-face_recognition.py"
    ],
    [
      "Script LBPH",
      "https://github.com/pethersonzada/face-capture/blob/be91f37c83faddc6264919fd034184eb6a9b1108/codigo-LBPH.py"
    ]
  ]
};
export const englishFaceCase={
  "slug": "face-capture",
  "name": "Face Capture",
  "stack": [
    "Python",
    "OpenCV",
    "MediaPipe",
    "face_recognition",
    "NumPy",
    "LBPH"
  ],
  "images": [],
  "repository": "https://github.com/pethersonzada/face-capture",
  "languages": [
    "Python"
  ],
  "type": "Computer vision project",
  "summary": "Local webcam face recognition using two approaches: embeddings and LBPH.",
  "sections": [
    [
      "The problem",
      "The project began as an exploration of alternatives to manual school attendance. Its technical goal was to experiment with webcam face detection and recognition."
    ],
    [
      "What I built",
      "I implemented two Python scripts: one uses face_recognition and OpenCV to compare embeddings; the other combines MediaPipe and LBPH to capture samples, train a local model and recognize faces. Enrollment uses local images."
    ],
    [
      "Evidence and limitations",
      "Both scripts are available on GitHub. The code handles capture failures and invalid images. No automated test suite, accuracy evaluation, school validation or deployment is established. This portfolio does not collect biometric images."
    ],
    [
      "Technical decision: two approaches",
      "I explored embeddings alongside an LBPH texture classifier. The latter requires local training; no benchmark establishes measured superiority."
    ],
    [
      "Technical decision: local processing",
      "Processing runs on the computer without an external service. Real-world use would require consent, biometric data protection, error evaluation and security safeguards."
    ]
  ],
  "links": [
    [
      "Source and documentation",
      "https://github.com/pethersonzada/face-capture"
    ],
    [
      "Embedding script",
      "https://github.com/pethersonzada/face-capture/blob/be91f37c83faddc6264919fd034184eb6a9b1108/codigo-face_recognition.py"
    ],
    [
      "LBPH script",
      "https://github.com/pethersonzada/face-capture/blob/be91f37c83faddc6264919fd034184eb6a9b1108/codigo-LBPH.py"
    ]
  ]
};
