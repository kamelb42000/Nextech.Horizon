import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Phenomena from './pages/Phenomena';
import Principles from './pages/Principles';
import Watch from './pages/Watch';
import About from './pages/About';
import Legal from './pages/Legal';
import Terms from './pages/Terms';
import ArticleDetail from './pages/ArticleDetail';
import PrincipleDetail from './pages/PrincipleDetail';
import NewsDetail from './pages/NewsDetail';
import { PageRoute } from './types';

function App() {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path={PageRoute.HOME} element={<Home />} />
          <Route path={PageRoute.PHENOMENA} element={<Phenomena />} />
          <Route path={`${PageRoute.PHENOMENA}/:id`} element={<ArticleDetail />} />
          <Route path={PageRoute.PRINCIPLES} element={<Principles />} />
          <Route path={`${PageRoute.PRINCIPLES}/:id`} element={<PrincipleDetail />} />
          <Route path={PageRoute.WATCH} element={<Watch />} />
          <Route path={`${PageRoute.WATCH}/:id`} element={<NewsDetail />} />
          <Route path={PageRoute.ABOUT} element={<About />} />
          <Route path={PageRoute.LEGAL} element={<Legal />} />
          <Route path={PageRoute.TERMS} element={<Terms />} />
          <Route path="*" element={<Navigate to={PageRoute.HOME} replace />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
}

export default App;