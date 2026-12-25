import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import {
  initDatabase,
  getTasks,
  insertTask,
  updateTask,
  toggleTask,
  deleteTask,
} from './src/db/tasksDb';

import TaskRow from './src/components/TaskRow';

const FILTERS = [
  { label: 'Tất cả', value: 'all' },
  { label: 'Đang làm', value: 'active' },
  { label: 'Hoàn thành', value: 'completed' },
];

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [editingTask, setEditingTask] = useState(null);

  const [currentPage, setCurrentPage] = useState('list');

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    startDatabase();
  }, []);

  async function startDatabase() {
    try {
      setError('');
      await initDatabase();
      await loadTasks();
    } catch (err) {
      console.error('Database error:', err);
      setError('Không thể khởi tạo cơ sở dữ liệu.');
    } finally {
      setLoading(false);
    }
  }

  async function loadTasks() {
    try {
      const result = await getTasks();
      setTasks(Array.isArray(result) ? result : []);
      setError('');
      return true;
    } catch (err) {
      console.error('Load tasks error:', err);
      setError('Không thể tải danh sách công việc.');
      return false;
    }
  }

  function handleAdd() {
    setEditingTask(null);
    setTitle('');
    setCurrentPage('form');
  }

  function handleEdit(task) {
    setEditingTask(task);
    setTitle(task.title);
    setCurrentPage('form');
  }

  function handleCancelEdit() {
    setEditingTask(null);
    setTitle('');
    setCurrentPage('list');
  }

  async function handleSave() {
    const cleanTitle = title.trim();

    if (!cleanTitle) {
      Alert.alert('Thông báo', 'Vui lòng nhập tên công việc.');
      return;
    }

    if (cleanTitle.length > 100) {
      Alert.alert(
        'Thông báo',
        'Tên công việc không được vượt quá 100 ký tự.'
      );
      return;
    }

    try {
      setSaving(true);
      setError('');

      if (editingTask) {
        await updateTask(editingTask.id, cleanTitle);
      } else {
        await insertTask(cleanTitle);
      }

      await loadTasks();

      setTitle('');
      setEditingTask(null);
      setCurrentPage('list');
    } catch (err) {
      console.error('Save task error:', err);
      Alert.alert('Lỗi', 'Không thể lưu công việc.');
    } finally {
      setSaving(false);
    }
  }

  async function handleToggle(task) {
    try {
      await toggleTask(task.id, Number(task.completed) !== 1);
      await loadTasks();
    } catch (err) {
      console.error('Toggle task error:', err);
      Alert.alert('Lỗi', 'Không thể cập nhật trạng thái công việc.');
    }
  }

  function handleDelete(task) {
    Alert.alert(
      'Xóa công việc',
      `Bạn có chắc muốn xóa "${task.title}" không?`,
      [
        {
          text: 'Hủy',
          style: 'cancel',
        },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteTask(task.id);

              if (editingTask?.id === task.id) {
                handleCancelEdit();
              }

              await loadTasks();
            } catch (err) {
              console.error('Delete task error:', err);
              Alert.alert('Lỗi', 'Không thể xóa công việc.');
            }
          },
        },
      ]
    );
  }

  async function handleRefresh() {
    setRefreshing(true);
    await loadTasks();
    setRefreshing(false);
  }

  const completedCount = useMemo(
    () => tasks.filter(task => Number(task.completed) === 1).length,
    [tasks]
  );

  const activeCount = tasks.length - completedCount;

  const filteredTasks = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return tasks.filter(task => {
      const matchesSearch = task.title
        .toLowerCase()
        .includes(keyword);

      const isCompleted = Number(task.completed) === 1;

      const matchesFilter =
        activeFilter === 'all' ||
        (activeFilter === 'active' && !isCompleted) ||
        (activeFilter === 'completed' && isCompleted);

      return matchesSearch && matchesFilter;
    });
  }, [tasks, search, activeFilter]);

  const today = new Date().toLocaleDateString('vi-VN', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  function renderHeader() {
    return (
      <View>
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <Text style={styles.heading}>
              QUẢN LÝ CÔNG VIỆC
            </Text>
            <Text style={styles.date}>{today}</Text>
          </View>

          <Pressable
            style={styles.headerAddButton}
            onPress={handleAdd}
          >
            <Text style={styles.headerAddText}>
              + Thêm
            </Text>
          </Pressable>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>▤</Text>
            <Text style={styles.statNumber}>{tasks.length}</Text>
            <Text style={styles.statLabel}>Tổng cộng</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statIcon}>◷</Text>
            <Text style={styles.statNumber}>{activeCount}</Text>
            <Text style={styles.statLabel}>Đang làm</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statIcon}>✓</Text>
            <Text style={styles.statNumber}>{completedCount}</Text>
            <Text style={styles.statLabel}>Hoàn thành</Text>
          </View>
        </View>

        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>

          <TextInput
            style={styles.searchInput}
            placeholder="Tìm kiếm công việc..."
            placeholderTextColor="#A69DB9"
            value={search}
            onChangeText={setSearch}
            returnKeyType="search"
          />

          {search.length > 0 && (
            <Pressable onPress={() => setSearch('')}>
              <Text style={styles.clearSearch}>×</Text>
            </Pressable>
          )}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Danh sách công việc
          </Text>

          <Text style={styles.taskCount}>
            {filteredTasks.length} mục
          </Text>
        </View>

        <View style={styles.filterRow}>
          {FILTERS.map(filter => {
            const selected = activeFilter === filter.value;

            return (
              <Pressable
                key={filter.value}
                style={[
                  styles.filterButton,
                  selected && styles.filterButtonActive,
                ]}
                onPress={() => setActiveFilter(filter.value)}
              >
                <Text
                  style={[
                    styles.filterText,
                    selected && styles.filterTextActive,
                  ]}
                >
                  {filter.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>
    );
  }

  function renderEmpty() {
    let message = 'Chưa có công việc nào.';
    let subtitle = 'Hãy thêm công việc đầu tiên của bạn nhé!';

    if (search.trim()) {
      message = 'Không tìm thấy kết quả.';
      subtitle = 'Thử tìm kiếm bằng từ khóa khác.';
    } else if (activeFilter === 'active') {
      message = 'Không có công việc đang làm.';
      subtitle = 'Bạn đã hoàn thành hết rồi!';
    } else if (activeFilter === 'completed') {
      message = 'Chưa có công việc hoàn thành.';
      subtitle = 'Hoàn thành một công việc để xem tại đây.';
    }

    return (
      <View style={styles.emptyCard}>
        <View style={styles.emptyIconCircle}>
          <Text style={styles.emptyIcon}>✧</Text>
        </View>

        <Text style={styles.emptyTitle}>{message}</Text>
        <Text style={styles.emptySubtitle}>{subtitle}</Text>
      </View>
    );
  }

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingScreen}>
        <StatusBar
          barStyle="dark-content"
          backgroundColor="#F1EDFF"
        />

        <ActivityIndicator size="large" color="#7655D9" />

        <Text style={styles.loadingText}>
          Đang tải công việc...
        </Text>
      </SafeAreaView>
    );
  }

  if (error && tasks.length === 0) {
    return (
      <SafeAreaView style={styles.loadingScreen}>
        <StatusBar
          barStyle="dark-content"
          backgroundColor="#F1EDFF"
        />

        <Text style={styles.errorTitle}>
          Không thể tải dữ liệu
        </Text>

        <Text style={styles.errorText}>{error}</Text>

        <Pressable
          style={styles.retryButton}
          onPress={startDatabase}
        >
          <Text style={styles.retryText}>Thử lại</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  // TRANG THÊM / CHỈNH SỬA CÔNG VIỆC
  if (currentPage === 'form') {
    return (
      <SafeAreaView style={styles.screen}>
        <StatusBar
          barStyle="dark-content"
          backgroundColor="#F1EDFF"
        />

        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <View style={styles.formPage}>
            <Pressable
              style={styles.backButton}
              onPress={handleCancelEdit}
            >
              <Text style={styles.backButtonText}>
                ‹ Quay lại
              </Text>
            </Pressable>

            <Text style={styles.formPageTitle}>
              {editingTask
                ? 'Chỉnh sửa công việc'
                : 'Thêm công việc'}
            </Text>

            <Text style={styles.formPageSubtitle}>
              {editingTask
                ? 'Cập nhật nội dung công việc của bạn.'
                : 'Hãy nhập công việc bạn cần thực hiện.'}
            </Text>

            <View style={styles.formCard}>
              <Text style={styles.formLabel}>
                TÊN CÔNG VIỆC
              </Text>

              <TextInput
                style={styles.taskInput}
                placeholder="Bạn cần làm gì hôm nay?"
                placeholderTextColor="#A69DB9"
                value={title}
                onChangeText={setTitle}
                maxLength={100}
                editable={!saving}
                returnKeyType="done"
                onSubmitEditing={handleSave}
                autoFocus
              />

              <Text style={styles.inputHint}>
                {title.length}/100 ký tự
              </Text>

              <Pressable
                style={[
                  styles.saveButton,
                  saving && styles.disabledButton,
                ]}
                onPress={handleSave}
                disabled={saving}
              >
                {saving ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.saveButtonText}>
                    {editingTask
                      ? 'Lưu thay đổi'
                      : 'Thêm công việc'}
                  </Text>
                )}
              </Pressable>

              <Pressable
                style={styles.formCancelButton}
                onPress={handleCancelEdit}
                disabled={saving}
              >
                <Text style={styles.cancelText}>Hủy</Text>
              </Pressable>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }

  // TRANG DANH SÁCH CÔNG VIỆC
  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F1EDFF"
      />

      <View
        pointerEvents="none"
        style={styles.backgroundOrbOne}
      />

      <View
        pointerEvents="none"
        style={styles.backgroundOrbTwo}
      />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <FlatList
          data={filteredTasks}
          keyExtractor={item => String(item.id)}
          renderItem={({ item }) => (
            <TaskRow
              task={item}
              onToggle={handleToggle}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
          ListHeaderComponent={renderHeader()}
          ListEmptyComponent={renderEmpty()}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          refreshing={refreshing}
          onRefresh={handleRefresh}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },

  screen: {
    flex: 1,
    backgroundColor: '#F1EDFF',
  },

  loadingScreen: {
    flex: 1,
    backgroundColor: '#F1EDFF',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },

  loadingText: {
    color: '#766A91',
    marginTop: 14,
    fontSize: 14,
  },

  backgroundOrbOne: {
    position: 'absolute',
    width: 230,
    height: 230,
    borderRadius: 115,
    backgroundColor: 'rgba(184, 160, 255, 0.22)',
    top: 100,
    right: -110,
  },

  backgroundOrbTwo: {
    position: 'absolute',
    width: 190,
    height: 190,
    borderRadius: 95,
    backgroundColor: 'rgba(215, 196, 255, 0.35)',
    bottom: 100,
    left: -100,
  },

  listContent: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 35,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
  },

  heading: {
    fontSize: 25,
    fontWeight: '800',
    color: '#30234E',
    letterSpacing: -0.8,
  },

  date: {
    color: '#9488AA',
    fontSize: 12,
    marginTop: 5,
    textTransform: 'capitalize',
  },

  headerAddButton: {
    backgroundColor: '#7655D9',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 14,
    marginLeft: 10,
  },

  headerAddText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },

  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 21,
  },

  statCard: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.73)',
    borderRadius: 19,
    borderWidth: 1,
    borderColor: '#FFFFFF',
    paddingVertical: 14,
    paddingHorizontal: 10,
    alignItems: 'center',
    shadowColor: '#7655D9',
    shadowOpacity: 0.05,
    shadowRadius: 9,
    elevation: 2,
  },

  statIcon: {
    color: '#8063D4',
    fontSize: 19,
    marginBottom: 5,
  },

  statNumber: {
    color: '#392A5C',
    fontSize: 21,
    fontWeight: '800',
  },

  statLabel: {
    color: '#9589AC',
    fontSize: 10,
    marginTop: 4,
    textAlign: 'center',
  },

  searchBox: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.76)',
    borderRadius: 17,
    borderWidth: 1,
    borderColor: '#FFFFFF',
    paddingHorizontal: 15,
    marginBottom: 23,
  },

  searchIcon: {
    color: '#8A76BD',
    fontSize: 25,
    marginRight: 10,
  },

  searchInput: {
    flex: 1,
    color: '#392A5C',
    fontSize: 13,
    paddingVertical: 0,
  },

  clearSearch: {
    fontSize: 23,
    color: '#9689B2',
    paddingLeft: 8,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 13,
  },

  sectionTitle: {
    color: '#392A5C',
    fontSize: 17,
    fontWeight: '800',
  },

  taskCount: {
    color: '#9487AE',
    fontSize: 11,
  },

  filterRow: {
    flexDirection: 'row',
    gap: 9,
    marginBottom: 16,
  },

  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 13,
    backgroundColor: 'rgba(255,255,255,0.62)',
    borderWidth: 1,
    borderColor: '#FFFFFF',
  },

  filterButtonActive: {
    backgroundColor: '#7655D9',
    borderColor: '#7655D9',
  },

  filterText: {
    color: '#8B7EA6',
    fontSize: 11,
    fontWeight: '700',
  },

  filterTextActive: {
    color: '#FFFFFF',
  },

  emptyCard: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.63)',
    borderWidth: 1,
    borderColor: '#FFFFFF',
    borderRadius: 22,
    paddingVertical: 35,
    paddingHorizontal: 20,
    marginBottom: 15,
  },

  emptyIconCircle: {
    width: 58,
    height: 58,
    borderRadius: 20,
    backgroundColor: 'rgba(118,85,217,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 13,
  },

  emptyIcon: {
    color: '#7655D9',
    fontSize: 30,
  },

  emptyTitle: {
    color: '#493968',
    fontSize: 15,
    fontWeight: '800',
  },

  emptySubtitle: {
    color: '#9A90AC',
    fontSize: 12,
    marginTop: 7,
    textAlign: 'center',
  },

  formPage: {
    flex: 1,
    padding: 22,
    paddingTop: 18,
  },

  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: 10,
    paddingHorizontal: 14,
    backgroundColor: 'rgba(255,255,255,0.75)',
    borderRadius: 13,
    marginBottom: 30,
  },

  backButtonText: {
    color: '#7655D9',
    fontSize: 14,
    fontWeight: '700',
  },

  formPageTitle: {
    color: '#30234E',
    fontSize: 27,
    fontWeight: '800',
    marginBottom: 8,
  },

  formPageSubtitle: {
    color: '#9488AA',
    fontSize: 13,
    marginBottom: 25,
  },

  formCard: {
    backgroundColor: 'rgba(255,255,255,0.78)',
    borderRadius: 21,
    borderWidth: 1,
    borderColor: '#FFFFFF',
    padding: 15,
    marginTop: 8,
    shadowColor: '#7655D9',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },

  formLabel: {
    color: '#8878AF',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.3,
    marginBottom: 12,
  },

  taskInput: {
    height: 48,
    borderRadius: 14,
    backgroundColor: 'rgba(243,239,252,0.9)',
    paddingHorizontal: 14,
    color: '#392A5C',
    fontSize: 13,
    borderWidth: 1,
    borderColor: '#E9E1F8',
  },

  inputHint: {
    color: '#A69DB9',
    fontSize: 10,
    marginTop: 9,
  },

  saveButton: {
    height: 50,
    backgroundColor: '#7655D9',
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 22,
  },

  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },

  disabledButton: {
    opacity: 0.6,
  },

  formCancelButton: {
    alignItems: 'center',
    paddingVertical: 14,
  },

  cancelText: {
    color: '#7655D9',
    fontSize: 12,
    fontWeight: '700',
  },

  errorTitle: {
    color: '#392A5C',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 8,
  },

  errorText: {
    color: '#8D819F',
    textAlign: 'center',
    marginBottom: 18,
  },

  retryButton: {
    backgroundColor: '#7655D9',
    borderRadius: 13,
    paddingHorizontal: 22,
    paddingVertical: 12,
  },

  retryText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});