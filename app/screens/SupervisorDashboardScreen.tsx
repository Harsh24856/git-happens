import React, { useEffect, useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, ActivityIndicator, SafeAreaView, FlatList, Modal, TextInput } from 'react-native';
import { styled } from 'nativewind';
import { API_BASE_URL } from '../config/config';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledSafeAreaView = styled(SafeAreaView);
const StyledTextInput = styled(TextInput);

interface Metrics {
  totalScreenings?: number;
  highRiskCases?: number;
  referralsMade?: number;
  followUpsDue?: number;
}

interface Alert {
  id: number;
  message: string;
  patient?: string;
  fieldWorker: string;
  type: string;
  status: string;
  timestamp: string;
}

interface FieldWorker {
    id: number;
    name: string;
    area: string;
    status: string;
    deviceStatus: string;
    patientsToday: number;
    highRiskCases: number;
}

const SupervisorDashboardScreen = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [metrics, setMetrics] = useState<Metrics>({});
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [fieldWorkers, setFieldWorkers] = useState<FieldWorker[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    async function loadSupervisorData() {
      try {
        const res = await fetch(`${API_BASE_URL}/supervisor/dashboard`);
        if (!res.ok) {
          throw new Error(`HTTP error ${res.status}`);
        }
        const data = await res.json();
        setMetrics(data.metrics || {});
        setAlerts(data.alerts || []);
        setFieldWorkers(data.fieldWorkers || []);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadSupervisorData();
  }, []);

  const tabs = [
    { id: 'overview', title: 'Overview' },
    { id: 'alerts', title: 'Alerts' },
    { id: 'fieldworkers', title: 'Field Workers' },
  ];

  const MetricCard = ({ title, value, colorClass }: { title: string, value: number | undefined, colorClass: string }) => (
    <StyledView className={`flex-1 p-4 rounded-lg border ${colorClass}`}>
      <StyledText className="text-2xl font-bold text-gray-800">{value ?? 'N/A'}</StyledText>
      <StyledText className="text-sm text-gray-600 mt-1">{title}</StyledText>
    </StyledView>
  );

  const AlertCard = ({ alert }: { alert: Alert }) => (
    <StyledView className={`p-4 border-l-4 ${alert.type === 'high-risk' ? 'border-red-400 bg-red-50' : 'border-orange-400 bg-orange-50'} rounded-r-lg mb-3`}>
      <StyledText className="font-semibold text-gray-900">{alert.message}</StyledText>
      <StyledText className="text-sm text-gray-600 mt-1">
        {alert.patient && `${alert.patient} • `}Field Worker: {alert.fieldWorker}
      </StyledText>
      <StyledText className="text-xs text-gray-500 mt-1">{new Date(alert.timestamp).toLocaleString()}</StyledText>
    </StyledView>
  );

  const FieldWorkerCard = ({ worker }: { worker: FieldWorker }) => (
      <StyledView className="bg-white p-4 rounded-lg shadow-md mb-4">
          <StyledView className="flex-row justify-between items-center">
              <StyledText className="text-lg font-bold text-gray-800">{worker.name}</StyledText>
              <StyledText className={`px-2 py-1 text-xs rounded-full ${worker.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{worker.status}</StyledText>
          </StyledView>
          <StyledText className="text-gray-600">Area: {worker.area}</StyledText>
          <StyledView className="mt-2 pt-2 border-t border-gray-200">
              <StyledText>Patients Today: {worker.patientsToday}</StyledText>
              <StyledText>High Risk Cases: {worker.highRiskCases}</StyledText>
          </StyledView>
      </StyledView>
  );

  const renderContent = () => {
    if (activeTab === 'overview') {
      return (
        <StyledView className="space-y-6">
          <StyledView className="flex-row gap-4">
             <MetricCard title="Total Screenings" value={metrics.totalScreenings} colorClass="border-blue-200 bg-blue-50" />
             <MetricCard title="High Risk Cases" value={metrics.highRiskCases} colorClass="border-red-200 bg-red-50" />
          </StyledView>
          <StyledView className="flex-row gap-4">
            <MetricCard title="Referrals Made" value={metrics.referralsMade} colorClass="border-orange-200 bg-orange-50" />
            <MetricCard title="Follow-ups Due" value={metrics.followUpsDue} colorClass="border-yellow-200 bg-yellow-50" />
          </StyledView>
          <StyledText className="text-lg font-semibold text-gray-900 mt-4">Recent Alerts</StyledText>
          {alerts.slice(0, 3).map((alert) => <AlertCard key={alert.id} alert={alert} />)}
        </StyledView>
      );
    }
    if (activeTab === 'alerts') {
        return <FlatList data={alerts} renderItem={({item}) => <AlertCard alert={item} />} keyExtractor={item => item.id.toString()} />;
    }
    if (activeTab === 'fieldworkers') {
        return (
            <StyledView>
                <StyledTouchableOpacity onPress={() => setModalVisible(true)} className="bg-blue-600 p-3 rounded-lg mb-4">
                    <StyledText className="text-white font-bold text-center">Add New Worker</StyledText>
                </StyledTouchableOpacity>
                <FlatList data={fieldWorkers} renderItem={({item}) => <FieldWorkerCard worker={item} />} keyExtractor={item => item.id.toString()} />
            </StyledView>
        );
    }
    return null;
  };


  if (loading) {
    return <StyledView className="flex-1 justify-center items-center bg-gray-50"><ActivityIndicator size="large" color="#4f46e5" /></StyledView>;
  }

  if (error) {
    return <StyledView className="flex-1 justify-center items-center bg-gray-50"><StyledText className="text-red-600 text-center">⚠️ Error: {error}</StyledText></StyledView>;
  }

  return (
    <StyledSafeAreaView className="flex-1 bg-gray-50">
        <ScrollView>
            <StyledView className="bg-blue-600 p-6">
                <StyledText className="text-3xl font-bold text-white mb-2">Supervisor Dashboard</StyledText>
            </StyledView>

            <StyledView className="flex-row border-b border-gray-200 bg-white">
                {tabs.map((tab) => (
                <StyledTouchableOpacity key={tab.id} onPress={() => setActiveTab(tab.id)} className={`py-4 px-2 border-b-2 flex-1 items-center ${activeTab === tab.id ? 'border-blue-500' : 'border-transparent'}`}>
                    <StyledText className={`font-medium text-sm ${activeTab === tab.id ? 'text-blue-600' : 'text-gray-500'}`}>{tab.title}</StyledText>
                </StyledTouchableOpacity>
                ))}
            </StyledView>

            <StyledView className="p-6">{renderContent()}</StyledView>
        </ScrollView>
        <Modal animationType="slide" transparent={true} visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
            <StyledView className="flex-1 justify-center items-center bg-black/50">
                <StyledView className="w-11/12 bg-white rounded-lg p-6">
                    <StyledText className="text-lg font-bold mb-4">Add New Field Worker</StyledText>
                    <StyledTextInput placeholder="Name" className="border border-gray-300 p-3 rounded-lg mb-3" />
                    <StyledTextInput placeholder="Area" className="border border-gray-300 p-3 rounded-lg mb-4" />
                    <StyledTouchableOpacity onPress={() => setModalVisible(false)} className="bg-blue-600 p-3 rounded-lg">
                        <StyledText className="text-white font-bold text-center">Add Worker</StyledText>
                    </StyledTouchableOpacity>
                     <StyledTouchableOpacity onPress={() => setModalVisible(false)} className="mt-2">
                        <StyledText className="text-red-500 text-center">Cancel</StyledText>
                    </StyledTouchableOpacity>
                </StyledView>
            </StyledView>
        </Modal>
    </StyledSafeAreaView>
  );
};

export default SupervisorDashboardScreen;