import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

export default function TaskRow({
  task,
  onToggle,
  onEdit,
  onDelete,
}) {
  const isCompleted = Number(task.completed) === 1;

  return (
    <View style={styles.card}>
      <Pressable
        style={styles.checkArea}
        onPress={() => onToggle(task)}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: isCompleted }}
      >
        <View
          style={[
            styles.checkbox,
            isCompleted && styles.checkboxChecked,
          ]}
        >
          {isCompleted && (
            <Text style={styles.checkmark}>✓</Text>
          )}
        </View>
      </Pressable>

      <Pressable
        style={styles.content}
        onPress={() => onToggle(task)}
      >
        <Text
          style={[
            styles.title,
            isCompleted && styles.completedTitle,
          ]}
        >
          {task.title}
        </Text>

        <Text style={styles.status}>
          {isCompleted ? '✓ Đã hoàn thành' : '○ Đang thực hiện'}
        </Text>
      </Pressable>

      <View style={styles.actions}>
        <Pressable
          style={styles.actionButton}
          onPress={() => onEdit(task)}
          accessibilityLabel="Sửa công việc"
        >
          <Text style={styles.editIcon}>✎</Text>
        </Pressable>

        <Pressable
          style={[styles.actionButton, styles.deleteButton]}
          onPress={() => onDelete(task)}
          accessibilityLabel="Xóa công việc"
        >
          <Text style={styles.deleteIcon}>×</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.76)',
    borderRadius: 20,
    paddingVertical: 16,
    paddingHorizontal: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.95)',
    shadowColor: '#6550B8',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  checkArea: {
    paddingRight: 12,
    paddingVertical: 5,
  },
  checkbox: {
    width: 25,
    height: 25,
    borderRadius: 9,
    borderWidth: 1.8,
    borderColor: '#B8ADD9',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.6)',
  },
  checkboxChecked: {
    backgroundColor: '#7655D9',
    borderColor: '#7655D9',
  },
  checkmark: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  content: {
    flex: 1,
    paddingRight: 8,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: '#30264A',
    lineHeight: 21,
  },
  completedTitle: {
    color: '#A49BB8',
    textDecorationLine: 'line-through',
  },
  status: {
    color: '#8E83A8',
    fontSize: 12,
    marginTop: 5,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  actionButton: {
    width: 35,
    height: 35,
    borderRadius: 12,
    backgroundColor: 'rgba(118, 85, 217, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  editIcon: {
    fontSize: 19,
    color: '#7655D9',
  },
  deleteButton: {
    backgroundColor: 'rgba(235, 91, 125, 0.12)',
  },
  deleteIcon: {
    color: '#E35D7D',
    fontSize: 24,
    lineHeight: 26,
  },
});