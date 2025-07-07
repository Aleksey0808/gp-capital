import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Modal,
} from 'react-native';
import { FinancialHealthContext } from '../context/FinancialHealthProvider';
import { AntDesign, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';

const TasksScreen = () => {
  const { goals, setGoal, deleteGoal, updateGoalProgress } = useContext(FinancialHealthContext);
  const [taskName, setTaskName] = useState('');
  const [targetValue, setTargetValue] = useState('');
  const [progressModalVisible, setProgressModalVisible] = useState(false);
  const [currentGoalId, setCurrentGoalId] = useState(null);
  const [progressValue, setProgressValue] = useState('');

  const handleAddTask = () => {
    if (!taskName.trim() || !targetValue || isNaN(targetValue)) {
      return;
    }

    setGoal({
      goal: taskName.trim(),
      target: parseFloat(targetValue),
      progress: 0,
    });

    setTaskName('');
    setTargetValue('');
  };

  const handleOpenProgressModal = (goalId) => {
    setCurrentGoalId(goalId);
    setProgressValue('');
    setProgressModalVisible(true);
  };

  const handleUpdateProgress = () => {
    if (!progressValue || isNaN(progressValue)) {
      return;
    }

    updateGoalProgress(currentGoalId, parseFloat(progressValue));
    setProgressModalVisible(false);
  };

  const handleDeleteTask = (goalId) => {
    deleteGoal(goalId);
  };

  const renderTask = ({ item }) => {
    const progressPercentage = ((item.progress / item.target) * 100).toFixed(0);

    return (
      <View style={styles.taskCard}>
        <View style={styles.taskHeader}>
          <Text style={styles.taskName}>{item.goal}</Text>
          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() => handleDeleteTask(item.id)}
          >
            <AntDesign name="delete" size={18} color="#b10505" />
          </TouchableOpacity>
        </View>
        <Text style={styles.taskProgress}>Target: ${item.target.toFixed(2)}</Text>
        <Text style={styles.taskProgress}>Progress: ${item.progress.toFixed(2)}</Text>
        <View style={styles.progressBarBackground}>
          <View style={[styles.progressBar, { width: `${progressPercentage}%` }]} />
        </View>
        {item.progress >= item.target ? (
          <Text style={styles.taskCompleted}>🎉 Goal Achieved!</Text>
        ) : (
          <TouchableOpacity
            style={styles.updateButton}
            onPress={() => handleOpenProgressModal(item.id)}
          >
            <FontAwesome5 name="chart-line" size={18} color="#FFF" />
            <Text style={styles.updateButtonText}>Track Progress</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  return (
    <LinearGradient colors={['#abc3ed', '#0057f2', '#abc3ed']} style={styles.container}>
      <SafeAreaView style={{ flex: 1, padding: 20, }}>
        <Text style={styles.header}>Financial Goals</Text>

        <View style={styles.inputSection}>
          <View style={styles.inputContainer}>
            <MaterialIcons name="edit" size={24} color="#0057f2" />
            <TextInput
              style={styles.input}
              placeholder="Goal Name"
              value={taskName}
              onChangeText={setTaskName}
            />
          </View>

          <View style={styles.inputContainer}>
            <FontAwesome5 name="target" size={20} color="#0057f2" />
            <TextInput
              style={styles.input}
              placeholder="Target Amount ($)"
              value={targetValue}
              onChangeText={setTargetValue}
              keyboardType="numeric"
            />
          </View>

          <TouchableOpacity style={styles.addButton} onPress={handleAddTask}>
            <AntDesign name="pluscircle" size={20} color="#FFF" />
            <Text style={styles.addButtonText}>Add New Goal</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={goals}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderTask}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <Text style={styles.noTasksText}>No goals yet. Add one to start!</Text>
          }
        />

        <Modal
          visible={progressModalVisible}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setProgressModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalHeader}>Update Goal Progress</Text>
              <TextInput
                style={styles.modalInput}
                placeholder="Enter progress ($)"
                value={progressValue}
                onChangeText={setProgressValue}
                keyboardType="numeric"
              />
              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={styles.modalButtonCancel}
                  onPress={() => setProgressModalVisible(false)}
                >
                  <Text style={styles.modalButtonText}>Close</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.modalButtonSave}
                  onPress={handleUpdateProgress}
                >
                  <Text style={styles.modalButtonText}>Update</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 25,
    textAlign: 'center',
    textShadowColor: '#FFD700',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  inputSection: {
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 20,
    paddingHorizontal: 20,
    marginBottom: 15,
    borderColor: '#FFD700',
    borderWidth: 2,
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  input: {
    flex: 1,
    height: 40,
    fontSize: 16,
    marginLeft: 15,
    color: '#000',
  },
  addButton: {
    flexDirection: 'row',
    backgroundColor: '#0057f2',
    borderRadius: 25,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  addButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  listContainer: {
    paddingBottom: 100,
  },
  taskCard: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 15,
    marginBottom: 15,
    borderColor: '#0057f2',
    borderWidth: 2,
    shadowColor: '#0057f2',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  taskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  taskName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  taskProgress: {
    fontSize: 14,
    color: '#6B6B6B',
    marginBottom: 5,
  },
  progressBarBackground: {
    height: 12,
    backgroundColor: '#E6F0FA',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 10,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#0057f2',
    borderRadius: 10,
  },
  taskCompleted: {
    fontSize: 16,
    color: '#228B22',
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 10,
  },
  updateButton: {
    backgroundColor: '#0057f2',
    borderRadius: 20,
    paddingVertical: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  updateButtonText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  deleteButton: {
    padding: 5,
    backgroundColor: 'transparent',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#FFF',
    borderRadius: 25,
    padding: 25,
    width: '85%',
    alignItems: 'center',
    shadowColor: '#0057f2',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  modalHeader: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0057f2',
    marginBottom: 20,
  },
  modalInput: {
    height: 50,
    borderWidth: 2,
    borderColor: '#0057f2',
    borderRadius: 15,
    width: '100%',
    paddingHorizontal: 15,
    marginBottom: 20,
    fontSize: 16,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  modalButtonCancel: {
    backgroundColor: '#B22222',
    borderRadius: 20,
    paddingVertical: 12,
    alignItems: 'center',
    flex: 1,
    marginRight: 10,
  },
  modalButtonSave: {
    backgroundColor: '#228B22',
    borderRadius: 20,
    paddingVertical: 12,
    alignItems: 'center',
    flex: 1,
  },
  modalButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  noTasksText: {
    textAlign: 'center',
    color: '#FFD700',
    fontSize: 16,
    marginTop: 20,
  },
});

export default TasksScreen;