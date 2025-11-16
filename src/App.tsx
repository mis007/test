import React, { Suspense } from 'react';
import { Route, Switch } from 'wouter';
import RouteSelection from './components/RouteSelection';
import RouteDetail from './components/RouteDetail';
import AttractionDetail from './components/AttractionDetail';
import ContentUpload from './components/ContentUpload';
import ContentReview from './components/ContentReview';
import AdminPanel from './components/AdminPanel';
import NotificationContainer from './components/common/NotificationContainer';
import { GlobalLoadingOverlay } from './utils/loadingManager';
import TestReport from './components/TestReport';
import TestEntrance from './components/TestEntrance';
import DatabaseTest from './components/DatabaseTest';
import AgentDemoApp from './components/agents/AgentDemoApp';
import MapComponent from './components/agents/MapComponent';
import AgentChat from './components/agents/AgentChat';
import EnhancedAgentChat from './components/agents/EnhancedAgentChat';
import HomePage from './components/HomePage';
import Home from './components/Home';

// 懒加载组件
const LazyRouteSelection = React.lazy(() => Promise.resolve({ default: RouteSelection }));
const LazyRouteDetail = React.lazy(() => Promise.resolve({ default: RouteDetail }));
const LazyAttractionDetail = React.lazy(() => Promise.resolve({ default: AttractionDetail }));
const LazyContentUpload = React.lazy(() => Promise.resolve({ default: ContentUpload }));
const LazyContentReview = React.lazy(() => Promise.resolve({ default: ContentReview }));
const LazyAdminPanel = React.lazy(() => Promise.resolve({ default: AdminPanel }));
const LazyTestReport = React.lazy(() => Promise.resolve({ default: TestReport }));
const LazyTestEntrance = React.lazy(() => Promise.resolve({ default: TestEntrance }));
const LazyDatabaseTest = React.lazy(() => Promise.resolve({ default: DatabaseTest }));
const LazyAgentDemoApp = React.lazy(() => Promise.resolve({ default: AgentDemoApp }));
const LazyMapComponent = React.lazy(() => Promise.resolve({ default: MapComponent }));
const LazyAgentChat = React.lazy(() => Promise.resolve({ default: AgentChat }));
const LazyEnhancedAgentChat = React.lazy(() => Promise.resolve({ default: EnhancedAgentChat }));
const LazyHomePage = React.lazy(() => Promise.resolve({ default: HomePage }));
const LazyHome = React.lazy(() => Promise.resolve({ default: Home }));

function App() {
  return (
    <div className="App h-screen flex flex-col">
      <Suspense fallback={
        <div className="flex justify-center items-center h-full">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      }>
        <Switch>
          <Route path="/" component={LazyHomePage} />
          <Route path="/home" component={LazyHomePage} />
          <Route path="/route-selection" component={LazyRouteSelection} />
          <Route path="/route/:type" component={LazyRouteDetail} />
          <Route path="/attraction/:id" component={LazyAttractionDetail} />
          <Route path="/content-upload" component={LazyContentUpload} />
          <Route path="/content-review" component={LazyContentReview} />
          <Route path="/admin" component={LazyAdminPanel} />
          <Route path="/test-report" component={LazyTestReport} />
          <Route path="/test" component={LazyTestEntrance} />
          <Route path="/database-test" component={LazyDatabaseTest} />
          <Route path="/agent-demo" component={LazyAgentDemoApp} />
          <Route path="/map" component={LazyMapComponent} />
          <Route path="/chat" component={LazyAgentChat} />
          <Route path="/enhanced-chat" component={LazyEnhancedAgentChat} />
        </Switch>
      </Suspense>
      <NotificationContainer />
      <GlobalLoadingOverlay />
    </div>
  );
}

export default App;