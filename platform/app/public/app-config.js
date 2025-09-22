window.config = {
  routerBasename: '/v1/viewer',
  showStudyList: true,
  defaultDataSourceName: 'fastapi',
  dataSources: [
    {
      namespace: '@ohif/extension-default.dataSourcesModule.dicomweb',
      sourceName: 'fastapi',
      configuration: {
        friendlyName: 'FastAPI DICOM Converter',
        name: 'fastapi',

        wadoUriRoot: 'http://localhost:8000/v1/dicomweb',
        qidoRoot: 'http://localhost:8000/v1/dicomweb',
        wadoRoot: 'http://localhost:8000/v1/dicomweb',

        qidoSupportsIncludeField: false,
        staticWado: true,

        imageRendering: 'wadouri',
        thumbnailRendering: 'wadouri',

        enableStudyLazyLoad: false,
        supportsFuzzyMatching: false,
      },
    },
  ],
};
